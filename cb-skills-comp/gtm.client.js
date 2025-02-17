//import { onLoad } from '../helpers/onLoad'
export const onLoad = (callback, delay = 1) => {
    // missed the load event, run now
    if (document.readyState === "complete") {
        setTimeout(() => callback(), delay);
    } else {
        window.addEventListener("load", function() {
            setTimeout(() => callback(), delay);
        });
    }
};

export default ({ app }) => {
    onLoad(() => {
        // const gId = 'GTM-MZ3NBT2';
        const gId = 'GTM-TEXT';
        const script = document.createElement("script");
        script.defer = true;

        script.innerHTML = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','` + gId + `');`;

        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function() {
            dataLayer.push(arguments);
        }
        gtag("js", new Date());
        gtag("config", gId);

    })
};
