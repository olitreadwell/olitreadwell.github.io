# My Personal Site

My [Personal Site](https://olitreadwell.com) is based on the template at [The Mother-Loving Website](https://github.com/olitreadwell/the-motherloving-website/). 

## Live Site

The website is available at [https://olitreadwell.com/](https://olitreadwell.com/).

## Setup

To run this project, download the source code and open `index.html` in your preferred web browser.

```bash
# clone the project down from GitHub
git clone https://github.com/olitreadwell/olitreadwell.github.io.git

# move into the newly cloned directory
cd olitreadwell.github.io

# open index.html in your default browser
open index.html
```

## Minified assets

Pages load minified assets (`assets/*.min.*`). Regenerate them after editing
the readable sources:

```bash
node scripts/minify.mjs
```

## Checks

```bash
npm test
```

The test suite checks the public job-search CTA and the referral page copy
contract. Run it after editing HTML, CSS, or `assets/refer.js`.

## Contributing

This github repo is not accepting any contributions. 

## License

Project source code is available under [![GPL-3.0](https://img.shields.io/github/license/olitreadwell/olitreadwell.github.io.svg)](https://github.com/olitreadwell/olitreadwell.github.io/blob/master/LICENSE).
