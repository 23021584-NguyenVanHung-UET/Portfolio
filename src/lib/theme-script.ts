export const THEME_KEY = "hn-theme";

/* Chạy ngay đầu <body>, trước khi nội dung được vẽ, để chế độ tối không bị chớp sáng */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
