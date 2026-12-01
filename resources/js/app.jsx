import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';


if (window.location.href.includes("maniac") && !localStorage.getItem("experimentNoticeAccepted")) {
    alert("このサイトは実験用です。");
    localStorage.setItem("experimentNoticeAccepted", "1");
}

createInertiaApp({
    title: (title) => `${title ? title : "共有データ処理"}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
