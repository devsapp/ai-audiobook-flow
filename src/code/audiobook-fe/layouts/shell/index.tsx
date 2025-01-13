import {
    StyleProvider,
    legacyLogicalPropertiesTransformer,
  } from '@ant-design/cssinjs';
  import { App, ConfigProvider } from 'antd';
  import zhCN from 'antd/locale/zh_CN';

  
  export function Main({ children }:any) {
    return (
      <StyleProvider
        hashPriority="high"
        transformers={[legacyLogicalPropertiesTransformer]}
      >
        <ConfigProvider
          locale={zhCN}
          theme={{
            token: {
              colorPrimary: '#1366ec',
              borderRadius: 4,
            },
            components: {
              Input: {
                activeBg: '#F7F8F9',
                hoverBg: '#F7F8F9',
              },
              Progress: {
                colorSuccess: '#1366ec',
              }
            },
          }}
        >
          <App>
            {children}
          </App>
        </ConfigProvider>
      </StyleProvider>
    );
  }
  