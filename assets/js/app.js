// Keep keyboard and history navigation immediate.
let pointerNavigation = false;
window.addEventListener('pointerdown', () => { pointerNavigation = true; });
window.addEventListener('keydown', () => { pointerNavigation = false; });
window.addEventListener('pageswap', event => {
    if (!pointerNavigation || event.activation?.navigationType === 'traverse') {
        event.viewTransition?.skipTransition();
    }
    pointerNavigation = false;
});

const logName = '[app] ';

if ('serviceWorker' in navigator) {
    console.log(logName, 'serviceWorker in navigation');
    window.addEventListener('load', function() {
    navigator.serviceWorker.register('/serviceWorker.js?build=v9')
            .then(function(registration) {
                console.log(logName, 'serviceWorker registration: SUCCESS', registration.scope);
            }, function(err) {
                console.log(logName, 'serviceWorker registration: FAILED');
            });
    });
}
