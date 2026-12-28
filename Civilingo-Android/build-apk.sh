#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="/Users/rithi/Desktop/mobileapp/Civilingo-Android"
OUT_DIR="/Users/rithi/Desktop/mobileapp/apk"
OUT_APK="$OUT_DIR/civilingo-1.0.0.apk"

JAVA_HOME="/Users/rithi/development/jdk-17/Contents/Home"
export JAVA_HOME
export PATH="$JAVA_HOME/bin:$PATH"

SDK_ROOT="/Users/rithi/Library/Android/sdk"
ANDROID_JAR="$SDK_ROOT/platforms/android-34/android.jar"
BT="$SDK_ROOT/build-tools/35.0.1"

BUILD="$PROJECT_DIR/build"
rm -rf "$BUILD"
mkdir -p "$BUILD/gen" "$BUILD/obj" "$BUILD/dex" "$OUT_DIR"

echo "==> 1. Compiling resources with aapt2..."
"$BT/aapt2" compile --dir "$PROJECT_DIR/res" -o "$BUILD/compiled_res.zip"

echo "==> 2. Linking manifest, resources, and offline web assets..."
"$BT/aapt2" link \
  -o "$BUILD/unsigned.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$PROJECT_DIR/AndroidManifest.xml" \
  --java "$BUILD/gen" \
  --auto-add-overlay \
  -A "$PROJECT_DIR/assets" \
  "$BUILD/compiled_res.zip"

echo "==> 3. Compiling Java sources..."
javac -encoding UTF-8 -source 8 -target 8 \
  -bootclasspath "$ANDROID_JAR" \
  -classpath "$ANDROID_JAR" \
  -d "$BUILD/obj" \
  "$BUILD/gen/com/civilingo/app/R.java" \
  "$PROJECT_DIR/src/com/civilingo/app/MainActivity.java"

echo "==> 4. Converting bytecode to DEX with d8..."
find "$BUILD/obj" -name "*.class" > "$BUILD/classes.list"
"$BT/d8" --lib "$ANDROID_JAR" --min-api 24 --output "$BUILD/dex" @"$BUILD/classes.list"

echo "==> 5. Packaging classes.dex into APK..."
cp "$BUILD/dex/classes.dex" "$BUILD/classes.dex"
(cd "$BUILD" && zip -q -u unsigned.apk classes.dex)

echo "==> 6. Aligning APK with zipalign..."
"$BT/zipalign" -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

KEYSTORE="$PROJECT_DIR/civilingo.keystore"
if [ ! -f "$KEYSTORE" ]; then
  echo "==> 7. Generating signing keystore..."
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storepass civilingo123 \
    -keypass civilingo123 \
    -alias civilingo \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -dname "CN=Civilingo, OU=Mobile, O=Civilingo, L=City, S=State, C=IN"
fi

echo "==> 8. Signing APK with apksigner..."
"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:civilingo123 \
  --key-pass pass:civilingo123 \
  --ks-key-alias civilingo \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --out "$OUT_APK" \
  "$BUILD/aligned.apk"

echo "==> 9. Verifying APK signature and metadata..."
"$BT/apksigner" verify --verbose "$OUT_APK"
"$BT/aapt2" dump badging "$OUT_APK" | head -n 12
ls -lh "$OUT_APK"
