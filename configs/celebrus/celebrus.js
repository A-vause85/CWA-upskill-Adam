/******/ (() => {
  // webpackBootstrap
  /******/ 'use strict';
  var __webpack_exports__ = {}; // CONCATENATED MODULE: ./src/utils/common-utils.ts

  /* eslint-disable */

  //creates a script and loads an external Javascript file
  var common_utils_loadScript = function loadScript(src, callback) {
    var loaded = false;
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = src;
    /* istanbul ignore next */
    script.onload = script.onreadystatechange = function () {
      if (!loaded && (!this.readyState || this.readyState === 'complete')) {
        loaded = true;
        callback && callback();
      }
    };
    document.getElementsByTagName('body')[0].appendChild(script);
  };
  //Retreieves a URL based
  var common_utils_getURLParam = function getURLParam(name) {
    var url =
      arguments.length > 1 && arguments[1] !== undefined
        ? arguments[1]
        : location.href;
    if (!url) url = location.href;
    name = name.replace(/[[]/, '\\[').replace(/[\]]/, '\\]');
    var regexS = '[\\?&]' + name + '=([^&#]*)';
    var regex = new RegExp(regexS);
    var results = regex.exec(url);
    return results == null ? null : results[1];
  };
  //Determines which server to connect to based on the environment
  var resolveCWAHost = function resolveCWAHost() {
    var cwaHost = 'https://online.lloydsbank.co.uk';
    var insertenvironment = common_utils_getEnvironment();
    switch (insertenvironment) {
      case 'dev':
        cwaHost = 'https://put07-dlp-online.digital.lloydsbank.co.uk';
        break;
      case 'stage':
        cwaHost = 'https://sit02-dlp-online-b.digital.lloydsbank.co.uk';
        break;
      case 'prod':
        cwaHost = 'https://online.lloydsbank.co.uk';
        break;
      case 'luat':
        cwaHost = 'https://online.lloydsbank.co.uk';
        break;
      case 'localhost':
        cwaHost = 'https://sit02-dlp-online-b.digital.lloydsbank.co.uk';
        break;
    }
    return cwaHost;
  };
  //sets API endpoints based on the URL structure.
  var common_utils_resolveCWAServletEndpoint =
    function resolveCWAServletEndpoint() {
      var cwaPathname =
        arguments.length > 0 && arguments[0] !== undefined
          ? arguments[0]
          : location.pathname;
      if (!cwaPathname) cwaPathname = location.pathname || '';
      var CWAServletEndpoint = '/personal/cwa';
      if (window.LBGCelebrusSDKUrl) {
        var cwaHost = resolveCWAHost();
        CWAServletEndpoint = ''.concat(cwaHost, '/personal/cwa');
      } else if (cwaPathname.includes('/sales-content/')) {
        if (cwaPathname.includes('/l/')) {
          CWAServletEndpoint = '/sales-content/cwa/l';
        } else if (cwaPathname.includes('/h/')) {
          CWAServletEndpoint = '/sales-content/cwa/h';
        } else if (cwaPathname.includes('/b/')) {
          CWAServletEndpoint = '/sales-content/cwa/b';
        } else if (cwaPathname.includes('/m/')) {
          CWAServletEndpoint = '/sales-content/cwa/m';
        }
      } else if (cwaPathname.includes('/personal/')) {
        CWAServletEndpoint = '/personal/cwa';
      }
      return CWAServletEndpoint;
    };
  //Identifies the environment based on known domain patterns.
  var common_utils_getEnvironment = function getEnvironment() {
    var url =
      arguments.length > 0 && arguments[0] !== undefined
        ? arguments[0]
        : window.location.href;
    var environment = '';
    var devArray = [
      'put01',
      'put02',
      'put04',
      'put07',
      'put05',
      'ia.lloydsbanking.cloud',
    ];
    var stageArray = [
      'put06',
      'put08',
      'put09',
      'put12',
      'put13',
      'put14',
      'sit02',
      'sit01',
      'sit03',
    ];
    var prodArray = [
      'online.lloydsbank.co.uk',
      'apply.lloydsbank.co.uk',
      'secure.lloydsbank.co.uk',
      'apis.lloydsbank.co.uk',
      'online.bankofscotland.co.uk',
      'apply.bankofscotland.co.uk',
      'secure.bankofscotland.co.uk',
      'apis.bankofscotland.co.uk',
      'halifax-online.co.uk',
      'apply.halifax-online.co.uk',
      'secure.halifax-online.co.uk',
      'apis.halifax-online.co.uk',
      'online.mbna.co.uk',
      'apis.mbna.co.uk',
    ];
    switch (true) {
      case /luat/.test(url):
        environment = 'luat';
        break;
      case /localhost/.test(url):
        environment = 'localhost';
        break;
      case new RegExp(stageArray.join('|')).test(url):
        environment = 'stage';
        break;
      case new RegExp(devArray.join('|')).test(url):
        environment = 'dev';
        break;
      case new RegExp(prodArray.join('|')).test(url):
        environment = 'prod';
        break;
      default:
        environment = 'prod';
        break;
    }
    return environment;
  };
  //Extracts a specific cookie value
  var getCookieValue = function getCookieValue(cookieName) {
    var _document$cookie$matc;
    var cookieVal =
      ((_document$cookie$matc = document.cookie.match(
        '(^|;)\\s*' + cookieName + '\\s*=\\s*([^;]+)',
      )) === null || _document$cookie$matc === void 0
        ? void 0
        : _document$cookie$matc.pop()) || '';
    return decodeURIComponent(cookieVal);
  };
  //
  var isNGA = function isNGA() {
    var url =
      arguments.length > 0 && arguments[0] !== undefined
        ? arguments[0]
        : window.location.href;
    return url.match(/nga=true|NGA=true|apis.|-apis/i) !== null;
  };
  var getUTCTimeInThreeHours = function getUTCTimeInThreeHours() {
    var date = new Date();
    date.setTime(date.getTime() + 3 * 60 * 60 * 1000);
    return date.toUTCString();
  }; // CONCATENATED MODULE: ./src/utils/consentsUtils.ts
  //This function, determines whether a user has given consent for performance and targeting cookies. Mapping Consent Cookies
  var getConsents = function getConsents() {
    var _consentsVal, _consentsVal2;
    var consentsVal = {};
    if (isNGA()) {
      var _window$nga_constants;
      consentsVal =
        ((_window$nga_constants = window['nga_constants']) === null ||
        _window$nga_constants === void 0
          ? void 0
          : _window$nga_constants.gdpr) || {};
    } else {
      var consnetCookieMapping = {
        0: 'tealium',
        c1: 'default',
        c2: 'essential',
        c3: 'functional',
        c4: 'performance',
        c5: 'targeting',
      };
      var consentCookie = getCookieValue('OPTOUTMULTI');
      consentsVal = consentCookie.split('|').reduce(function (c, v) {
        c[consnetCookieMapping[v.split(':')[0]]] = v.split(':')[1] === '0';
        return c;
      }, {});
    }
    if (
      (_consentsVal = consentsVal) !== null &&
      _consentsVal !== void 0 &&
      _consentsVal.performance &&
      (_consentsVal2 = consentsVal) !== null &&
      _consentsVal2 !== void 0 &&
      _consentsVal2.targeting
    ) {
      return true;
    } else {
      return false;
    }
  }; // CONCATENATED MODULE: ./src/utils/insertUtils.ts
  //Builds a URL for Celebrus Insert based on the environment
  var createInsertIISUrl = function createInsertIISUrl() {
    var insertFileName = 'ProdCelebrusInsert';
    var insertenvironment = getEnvironment();
    switch (insertenvironment) {
      case 'dev':
        insertFileName = 'DevCelebrusInsert';
        break;
      case 'stage':
        insertFileName = 'PreProdCelebrusInsert';
        break;
      case 'prod':
        insertFileName = 'ProdCelebrusInsert';
        break;
      case 'luat':
        insertFileName = 'ProdCelebrusInsert';
        break;
      case 'localhost':
        insertFileName = 'PreProdCelebrusInsert';
        break;
    }
    var version = getURLParam('celebrus-tagging-version') || '1.0.0-d6c8a8';
    var CWAServletEndpoint = resolveCWAServletEndpoint();
    return ''
      .concat(CWAServletEndpoint, '/pec/celebrus-tagging/content/')
      .concat(version, '/')
      .concat(insertFileName, '.js');
  };
  //Builds the URL for loading Tealium tracking scripts, selecting the correct file based on the environment
  var createInsertTealiumUrl = function createInsertTealiumUrl() {
    var insertFileName = 'utag.1791';
    var insertFolderName = 'dev';
    var insertenvironment = common_utils_getEnvironment();
    switch (insertenvironment) {
      case 'dev':
        insertFileName = 'utag.1789';
        break;
      case 'stage':
        insertFileName = 'utag.1790';
        break;
      case 'prod':
        insertFileName = 'utag.1791';
        break;
      case 'luat':
        insertFileName = 'utag.1791';
        break;
      case 'localhost':
        insertFileName = 'utag.1790';
        break;
    }
    var tealiumHostUrl = 'https://tags.tiqcdn.com';
    return ''
      .concat(tealiumHostUrl, '/utag/lbg/main/')
      .concat(insertFolderName, '/')
      .concat(insertFileName, '.js');
  };
  //Sets up window.LBGCelebrusApi with the appropriate CSA name for tracking, depending on the environment.
  var initialiseCelebrusAPI = function initialiseCelebrusAPI() {
    window.LBGCelebrusApi = {};
    var insertenvironment = common_utils_getEnvironment();
    var csaName = 'LloydsprodCSA';
    switch (insertenvironment) {
      case 'dev':
        csaName = 'lbgtestCSA';
        break;
      case 'stage':
        csaName = 'lbgtestCSA';
        break;
      case 'prod':
        csaName = 'LloydsprodCSA';
        break;
      case 'luat':
        csaName = 'LloydsprodCSA';
        break;
      case 'localhost':
        csaName = 'lbgtestCSA';
        break;
    }
    window.LBGCelebrusApi.CSAName = csaName;
  };
  //Blocks user identity tracking if they haven't given consent for performance or targeting cookies.
  var filterIdentityEvents = function filterIdentityEvents(eventType) {
    if (eventType === 'identity') {
      if (getConsents()) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  };
  //Defines several functions attached to window.LBGCelebrusApi, enabling interaction with the tracking API
  var exposeCelebrusAPIFns = function exposeCelebrusAPIFns() {
    window.LBGCelebrusApi.formSubmit = function (payload) {
      if (window[''.concat(window.LBGCelebrusApi.CSAName, 'CelebrusApi')]) {
        window[
          ''.concat(window.LBGCelebrusApi.CSAName, 'CelebrusApi')
        ].formSubmit(payload);
      }
    };
    window.LBGCelebrusApi.click = function (payload) {
      if (window[''.concat(window.LBGCelebrusApi.CSAName, 'CelebrusApi')]) {
        window[''.concat(window.LBGCelebrusApi.CSAName, 'CelebrusApi')].click(
          payload,
        );
      }
    };
    window.LBGCelebrusApi.setPageID = function (pageName) {
      window[''.concat(window.LBGCelebrusApi.CSAName, 'PageID')] = pageName;
    };
    window.LBGCelebrusApi.doReInit = function () {
      if (window[''.concat(window.LBGCelebrusApi.CSAName, 'CelebrusApi')]) {
        window[
          ''.concat(window.LBGCelebrusApi.CSAName, 'CelebrusApi')
        ].doReInit();
      }
    };
    window.LBGCelebrusApi.sendJsonData = function (payload, eventType) {
      if (filterIdentityEvents(eventType)) {
        return;
      }
      if (window[''.concat(window.LBGCelebrusApi.CSAName, 'SendJsonData')]) {
        window[''.concat(window.LBGCelebrusApi.CSAName, 'SendJsonData')](
          payload,
        );
      }
    };
  };
  // Checks if the user has opted into performance & targeting cookies using
  var setConsentsToSDK = function setConsentsToSDK() {
    if (getConsents()) {
      var _window$LBGCelebrusAp;
      document.cookie = ''
        .concat(
          (_window$LBGCelebrusAp = window.LBGCelebrusApi) === null ||
            _window$LBGCelebrusAp === void 0
            ? void 0
            : _window$LBGCelebrusAp.CSAName,
          'P3P=optedIn;path=/;expires=',
        )
        .concat(getUTCTimeInThreeHours());
    } else {
      var _window$LBGCelebrusAp2;
      document.cookie = ''
        .concat(
          (_window$LBGCelebrusAp2 = window.LBGCelebrusApi) === null ||
            _window$LBGCelebrusAp2 === void 0
            ? void 0
            : _window$LBGCelebrusAp2.CSAName,
          'P3P=anonymous;path=/;expires=',
        )
        .concat(getUTCTimeInThreeHours());
    }
  };
  var loadIISInsert = function loadIISInsert() {
    var src = createInsertIISUrl();
    loadScript(src);
  };
  var loadTealiumInsert = function loadTealiumInsert() {
    var src = createInsertTealiumUrl();
    common_utils_loadScript(src);
  }; // CONCATENATED MODULE: ./src/index.tsx
  //Initializes Celebrus API, Exposes interaction functions, Sets user consent preferences, Loads Tealium tracking scripts
  initialiseCelebrusAPI();
  exposeCelebrusAPIFns();
  setConsentsToSDK();
  loadTealiumInsert();
  /******/
})();
