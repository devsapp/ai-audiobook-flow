import React, { useState, useEffect, useMemo } from 'react';
import { AppProps } from "next/app";
import Head from "next/head";
import { Main } from 'layouts/shell';
import { ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import '../styles/global.scss';
import '@/assets/icons/iconfont.css';

const Context = React.createContext({ name: 'Default' });
export default function App(props: AppProps) {
  const { Component, pageProps } = props;
  const [render, setRender] = useState(false);
  useEffect(() => {
    setRender(true);
  }, []);
  const contextValue = useMemo(() => ({ name: 'Ant Design' }), []);
  return (
    <>
      <Head>
        <title>有声读物</title>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
      </Head>
      <ConfigProvider
        locale={zhCN}
        theme={{
          algorithm: theme.defaultAlgorithm,
        }}
      >
        <Context.Provider value={contextValue}>
          {render ? <Main><Component {...pageProps} /></Main> : null}
        </Context.Provider>
      </ConfigProvider>
    </>
  );
}
