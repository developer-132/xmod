# XMod Patcher
XMod is a Chromium extension for upgrading and popular websites. It is _definitely_ a work in progress, and **currently only supports very few websites**, but it will get patches for popular websites that make the experience for that website better.

### Supported Websites
- example.com
- www.google.com

_more coming soon!_

## How to use XMod
To use XMod, first download the latest release and unzip it. Then go to chrome://extensions (or your browser's extension page), and turn on developer options. Then click _Load Unpacked_, and select the unzipped folder. Then you're ready to go! To test it's working, go to [example.com](https://example.com) and the background should be blue with some text changed.

## Extensions for XMod (v0.1.1 and over)
Yeah... extensions for an extension... interesting concept....

To make a site not supported by XMod work with it, you have to make two files:
- [website-domain].js (for changing HTML and JS)
- [website-domain].css (for changing CSS)

So if you want to mod example.com, then they would be called example.com.js, and example.com.css.
Once you've put code in these files (or you got an AI to :/), then put them in the sites folder in the extension, then reload the extension, and you're done!
> [Tip]
When editing HTML with the .js file, use the XMod API to make your Scripting easier. It's documented below.

## XMod Scripting API
_info will be listed here soon..._
