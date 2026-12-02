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
          colorBgBase: isDark ? '#001529' : '#ffffff',
          colorBgContainer: isDark ? '#0a2540' : '#ffffff',
          colorBgLayout: isDark ? '#001529' : '#f5f6fa',
          borderRadius: 12,
        },
        components: {
          Layout: {
            siderBg: isDark ? '#001529' : '#ffffff',
            headerBg: isDark ? '#001529' : '#ffffff',
          },
          Menu: {
            darkItemBg: '#001529',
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


