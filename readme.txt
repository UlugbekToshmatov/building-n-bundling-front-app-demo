First, add your files like index.js, index.html, styles.scss, etc...

Then, add the necessary configuration files such as package.json, tsconfig.json, and webpack.config.ts for instance.

After that, run the following command so that the dependencies in the package.json are all installed:
  npm install

Following the above command, to build, run:
  npm run build   // passes '--env production' to webpack config
or
  npm run build:dev   // passes '--env development' to webpack config