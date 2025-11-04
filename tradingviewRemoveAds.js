// ==UserScript==
// @name         TradingView - Remove ads from charts
// @version      0.1
// @description  Removes pop up ads from TradingView charts
// @author       captain
// @icon         https://www.tradingview.com/favicon.ico
// @match        https://www.tradingview.com/chart/*
// @match        https://www.tradingview.com/*
// @grant        none
// @namespace    http://tampermonkey.net/
// ==/UserScript==

(function() {
    'use strict';

    // MutationObserver: remove ad nodes as soon as they're added to the DOM
    function observeForAds() {
        const iframeSelectors = 'iframe[id*="google_ads_iframe"], iframe[id*="googleads"], iframe[src*="googlesyndication"], iframe[src*="doubleclick.net"], iframe[src*="ads"]';
        const otherSelectors = '#adunit, .tv-advertising, .tv-advertisement, [class*="advertisement"], [class*="banner-ads"]';
        const combined = iframeSelectors + ', ' + otherSelectors;

        const observer = new MutationObserver(mutations => {
            for (const m of mutations) {
                for (const added of m.addedNodes) {
                    if (!(added instanceof Element)) continue;

                    try {
                        // If the added node itself matches an ad selector, remove it
                        if (added.matches && added.matches(combined)) {
                            added.remove();
                            console.log('Ad removed by MutationObserver:', added);
                            continue;
                        }

                        // Otherwise search its descendants for ad elements
                        const found = added.querySelectorAll(combined);
                        found.forEach(el => {
                            try {
                                el.remove();
                                console.log('Ad descendant removed by MutationObserver:', el);
                            } catch (e) {
                                console.error('Failed to remove ad descendant', el, e);
                            }
                        });
                    } catch (err) {
                        console.error('Error in MutationObserver ad removal:', err);
                    }
                }
            }
        });

        // Observe the whole document for added nodes
        observer.observe(document.documentElement || document.body, { childList: true, subtree: true });
        return observer;
    }

    // Start observing for ads
    const adObserver = observeForAds();
})();
