import TopBar from "./components/topbar/TopBar";
import SideBar from "./components/sidebar/SideBar";

import { ConfigProvider, theme as antdTheme } from 'antd';
import { useState, useEffect } from 'react';

const App = () => {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <ConfigProvider
      theme={{
        algorithm: theme === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,   // 深色演算法
        token: {
          colorPrimary: isDark ? '#00d4ff' : '#0891b2',
          colorBgBase: isDark ? '#050b18' : '#ffffff',
          colorBgLayout: isDark ? '#050b18' : '#f5f6fa',
          colorBgContainer: isDark ? '#0f1b2e' : '#ffffff',
          colorBorder: isDark ? '#1e3a5f' : '#d9d9d9',
          colorBorderSecondary: isDark ? '#16294a' : '#f0f0f0',
          borderRadius: 12,
          fontSize: 16,           // 全站文字大小，預設 14，所有 antd 元件的基準字級
        },
        components: {
          Layout: {
            siderBg: isDark ? '#001529' : '#ffffff',
            headerBg: isDark ? '#001529' : '#ffffff',
          },
          Menu: {
            darkItemBg: '#0a1220',
            darkItemSelectedBg: 'rgba(0, 212, 255, 0.15)',
            darkItemSelectedColor: '#00d4ff',
            itemHeight: 55,       // 每個選項的高度，預設 40
            fontSize: 18,         // 選單文字大小
          },
        },
      }}
    >
      <TopBar theme={theme} setTheme={setTheme} />
      <div>
        <SideBar theme={theme} />
      </div>
    </ConfigProvider>
  );
};

export default App;


