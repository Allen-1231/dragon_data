import React, { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme as antdTheme } from 'antd';

const { Header, Sider, Content } = Layout;
const SideBar = ({ theme }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = antdTheme.useToken();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider theme={theme} trigger={null} collapsible collapsed={collapsed} 
        width={170}            // 展開時寬度，預設 200
        collapsedWidth={72}    // 收合時寬度，預設 80
      >
        <div className="demo-logo-vertical" />
        <Menu
          theme={theme}
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              icon: <UserOutlined />,
              label: 'nav 1',
            },
            {
              key: '2',
              icon: <VideoCameraOutlined />,
              label: 'nav 2',
            },
            {
              key: '3',
              icon: <UploadOutlined />,
              label: 'nav 3',
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, borderBottom: '1px solid #1e3a5f' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <div style={{
            border: '1px solid rgba(0,212,255,0.25)',
            boxShadow: '0 0 24px rgba(0,212,255,0.08)',
          }}>
            Content
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default SideBar;