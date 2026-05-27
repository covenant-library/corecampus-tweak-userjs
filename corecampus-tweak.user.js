// ==UserScript==
// @name         CoreCampus Photo Loader
// @namespace    http://library.covenantseminary.edu/
// @version      2026-05-27b
// @description  Highlight the student photo load
// @author       Steve Jamieson
// @match        https://cov-web.scansoftware.com/cafeweb/tapestry?service=external/DocAndPicUploadsPage*
// @icon         https://cov-web.scansoftware.com/favicon.ico
// @grant        GM_addStyle
// @updateURL    https://github.com/covenant-library/corecampus-tweak-userjs/raw/refs/heads/main/corecampus-tweak.user.js
// @downloadURL  https://github.com/covenant-library/corecampus-tweak-userjs/raw/refs/heads/main/corecampus-tweak.user.js
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle ( `
#multiUploadForm:has(input[name="photoType"]) {
  background-color: lightgoldenrodyellow;
  box-shadow: 0px 0px 1em 0px rgba(0,0,0,0.25);
  padding: 1em;
  margin: 0 -1em;
}
    ` );
})();