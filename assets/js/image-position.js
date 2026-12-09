(() => {
    document.querySelectorAll('img[data-image-position]').forEach(image => {
        const position = image.dataset.imagePosition;
        if (!CSS.supports('object-position', position)) {
            console.warn(`Invalid image_position "${position}"`, image);
            return;
        }
        image.style.objectPosition = position;
    });
})();
