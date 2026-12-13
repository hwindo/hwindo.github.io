const logName = '[app] ';

if ('serviceWorker' in navigator) {
    console.log(logName, 'serviceWorker in navigation');
    window.addEventListener('load', function() {
    navigator.serviceWorker.register('/serviceWorker.js?build=v7')
            .then(function(registration) {
                console.log(logName, 'serviceWorker registration: SUCCESS', registration.scope);
            }, function(err) {
                console.log(logName, 'serviceWorker registration: FAILED');
            });
    });
}
