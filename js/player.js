window.luzPlayer = {
    attachHls: function (video, url) {
        try {
            if (video._hls) { video._hls.destroy(); video._hls = null; }
            video.pause();
            video.removeAttribute('src');
            video.load();

            if (video.canPlayType('application/vnd.apple.mpegurl')) {
                video.src = url;
                video.play().catch(function () {});
                return 'native';
            }
            if (window.Hls && window.Hls.isSupported()) {
                var hls = new window.Hls({ enableWorker: true });
                hls.loadSource(url);
                hls.attachMedia(video);
                hls.on(window.Hls.Events.MANIFEST_PARSED, function () { video.play().catch(function () {}); });
                hls.on(window.Hls.Events.ERROR, function (_, data) {
                    if (data.fatal) { console.warn('HLS error', data.type, data.details); }
                });
                video._hls = hls;
                return 'hlsjs';
            }
            return 'unsupported';
        } catch (e) {
            return 'error: ' + e;
        }
    },
    detach: function (video) {
        if (!video) return;
        if (video._hls) { video._hls.destroy(); video._hls = null; }
        video.pause();
        video.removeAttribute('src');
        video.load();
    },
    playInput: function (input, video) {
        if (!input || !input.files || !input.files.length) return null;
        if (video._objectUrl) URL.revokeObjectURL(video._objectUrl);
        var url = URL.createObjectURL(input.files[0]);
        video._objectUrl = url;
        video.src = url;
        video.play().catch(function () {});
        return input.files[0].name;
    }
};
