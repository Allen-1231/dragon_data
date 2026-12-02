import React from 'react';
import {
    DesktopOutlined,
    FileOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    PieChartOutlined,
    TeamOutlined,
    SunOutlined,
    MoonOutlined
} from '@ant-design/icons';
import { Button, Layout, Menu, theme as antdTheme } from 'antd';
const { Header, Content, Sider } = Layout;
const layoutStyle = {
    minHeight: '100vh',
};
const items = [PieChartOutlined, DesktopOutlined, TeamOutlined, FileOutlined].map(
    (icon, index) => ({
        key: String(index + 1),
        icon: React.createElement(icon),
        label: `nav ${index + 1}`,
    }),
);
const AppLayout = ({ theme, setTheme }) => {
    const [collapsed, setCollapsed] = React.useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = antdTheme.useToken();
    return (
        <Layout style={layoutStyle}>
            <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px' }}>
                <h1 style={{ margin: 0, marginTop: 5, fontSize: 30 }}>台灣 Python / AI 工程師職缺與技能需求分析</h1>
                <Button
                    type="text"
                    icon={theme === 'dark' ? <SunOutlined /> : <MoonOutlined />}
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                />
            </Header>
            <Layout style={{ marginTop: 15 }}>
                <Sider
                    collapsible
                    collapsed={collapsed}
                    theme={theme}
                    trigger={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onCollapse={setCollapsed}
                >
                    <Menu theme={theme} mode="inline" defaultSelectedKeys={['1']} items={items} />
                </Sider>
                <Content style={{ margin: '8px 16px 0' }}>
                    <div
                        style={{
                            padding: 24,
                            minHeight: '88vh',
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        內容
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};
export default AppLayout;