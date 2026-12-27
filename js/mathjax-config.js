// Shared TeX settings for MathJax 4 with the default New Computer Modern font.
window.MathJax = {
    tex: {
        inlineMath: [['$', '$'], ['\\(', '\\)']],
        displayMath: [['\\[', '\\]'], ['$$', '$$']],
        processEscapes: true
    },
    output: {
        displayOverflow: 'linebreak',
        linebreaks: {width: '95%'}
    }
};
