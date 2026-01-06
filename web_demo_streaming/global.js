// Setup if needed and start recording.
async () => {
    console.log("Qwen2-VL Streaming Script Loading...");

    const findElement = (selector) => {
        const el = document.querySelector(selector);
        if (!el) console.warn(`Element with selector "${selector}" not found.`);
        return el;
    };

    window.getCameraFrame = () => {
        try {
            const video = document.querySelector('#gradio_image_camera_preview video');
            if (!video || video.videoWidth === 0) return null;
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0);
            return canvas.toDataURL('image/jpeg', 0.8);
        } catch (e) { return null; }
    };

    window.getScreenshotFrame = () => {
        try {
            const video = document.querySelector('#gradio_image_screen_preview video');
            if (!video || video.videoWidth === 0) return null;
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0);
            return canvas.toDataURL('image/jpeg', 0.8);
        } catch (e) { return null; }
    };

    window.startCameraStreaming = () => {
        console.log("Starting camera streaming...");
        const intervalInput = document.querySelector('#gradio_camera_frame_interval textarea') || 
                             document.querySelector('#gradio_camera_frame_interval input');
        const interval = intervalInput ? parseFloat(intervalInput.value) * 1000 : 1000;
        
        if (window.cameraIntervalId) clearInterval(window.cameraIntervalId);
        window.cameraIntervalId = setInterval(() => {
            const btn = document.querySelector('#gradio_button_camera_stream_submit');
            if (btn) btn.click();
        }, interval);
    };

    window.startScreenStreaming = () => {
        console.log("Starting screen streaming...");
        const intervalInput = document.querySelector('#gradio_screen_frame_interval textarea') || 
                             document.querySelector('#gradio_screen_frame_interval input');
        const interval = intervalInput ? parseFloat(intervalInput.value) * 1000 : 5000;
        
        if (window.screenIntervalId) clearInterval(window.screenIntervalId);
        window.screenIntervalId = setInterval(() => {
            const btn = document.querySelector('#gradio_button_screen_stream_submit');
            if (btn) btn.click();
        }, interval);
    };

    console.log("Qwen2-VL Streaming Script Loaded.");
}
