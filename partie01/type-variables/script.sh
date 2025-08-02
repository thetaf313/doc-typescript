#!/bin/bash

npm init -y && \

npm install --save-dev typescript ts-node nodemon @types/node && \
npx tsc --init && \
# npx tsc --init --rootDir src --outDir dist --module commonjs --target es6 --strict --esModuleInterop --skipLibCheck --forceConsistentCasingInFileNames --noEmitError --typeRoots ./node_modules/@types

# Create src directory and index.ts file
mkdir src && \
echo "// TypeScript entry point" > src/index.ts && \

# Update tsconfig.json with commonjs module and rootDir
npx json -I -f tsconfig.json -e 'this.compilerOptions.module="commonjs"; this.compilerOptions.rootDir="./src"; this.compilerOptions.outDir="./dist"; this.compilerOptions.target="es6"; this.compilerOptions.strict=true; this.compilerOptions.esModuleInterop=true; this.compilerOptions.skipLibCheck=true; this.compilerOptions.forceConsistentCasingInFileNames=true; this.compilerOptions.noEmitError=true; this.compilerOptions.typeRoots=["./node_modules/@types"]'

# Update package.json scripts
npx json -I -f package.json -e 'this.scripts.start="ts-node src/index.ts"; this.scripts.dev="nodemon --watch '\''src/**/*.ts'\'' --exec ts-node src/index.ts"; this.scripts.build="tsc"'


