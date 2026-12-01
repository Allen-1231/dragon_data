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
          colorPrimary: '#00e5c0',
          colorBgBase: isDark ? '#0f172a' : '#ffffff',
          colorBgContainer: isDark ? '#1e293b' : '#ffffff',
          colorBgLayout: isDark ? '#0f172a' : '#f5f6fa',
          borderRadius: 12,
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


