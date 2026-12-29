#!/bin/bash
# APK derlemesi (Gradle yok): aapt + kotlinc + dx + apksigner
set -euo pipefail
cd "$(dirname "$0")"
WEB=${WEB:-..}; OUT=out; JAR=${JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}; KT=${KT:-/home/claude/kt/kotlinc}
: "${KEYSTORE:?KEYSTORE gerekli}" "${KEYSTORE_PASSWORD:?KEYSTORE_PASSWORD gerekli}"
SURUM_KOD=${SURUM_KOD:-1}; SURUM_AD=${SURUM_AD:-1.0}
rm -rf $OUT; mkdir -p $OUT/assets/www/apk $OUT/classes
cp -r $WEB/{index.html,css,js,data,simge,fonts,manifest.webmanifest} $OUT/assets/www/
cp $WEB/apk/liste.js $OUT/assets/www/apk/
rm -f $OUT/assets/www/js/{meydan-yonetim,panel,kullanim-yonetim,kisi-yonetim,rapor-yonetim}.js
mkdir -p $OUT/gen
aapt package -f -m -J $OUT/gen -M app/src/main/AndroidManifest.xml -S app/src/main/res -I $JAR
javac --release 8 -d $OUT/classes $OUT/gen/com/bes/app/R.java
$KT/bin/kotlinc app/src/main/java/com/bes/app/*.kt -classpath $JAR:$OUT/classes -no-jdk -jvm-target 1.8 -Xlambdas=class -Xsam-conversions=class -Xstring-concat=inline -d $OUT/classes
unzip -qo $KT/lib/kotlin-stdlib.jar 'kotlin/*' -d $OUT/classes
rm -rf $OUT/classes/META-INF
dalvik-exchange --dex --min-sdk-version=26 --output=$OUT/classes.dex $OUT/classes
aapt package -f -M app/src/main/AndroidManifest.xml -S app/src/main/res -A $OUT/assets -I $JAR --min-sdk-version 26 --target-sdk-version 34 --version-code "$SURUM_KOD" --version-name "$SURUM_AD" -F $OUT/ham.apk
(cd $OUT && zip -q ham.apk classes.dex)
zipalign -f 4 $OUT/ham.apk $OUT/hizali.apk
apksigner sign --ks "$KEYSTORE" --ks-key-alias bes --ks-pass env:KEYSTORE_PASSWORD --out $OUT/5e5.apk $OUT/hizali.apk
apksigner verify --print-certs $OUT/5e5.apk
