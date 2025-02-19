export const sizes = {
    xs: '320',
    sm: '576',
    md: '768',
    lg: '1024',
    xl: '1440',
    xxl: '1920'
};
export const getMediaQuery = (size) => `(max-width: ${sizes[size]}px)`;
