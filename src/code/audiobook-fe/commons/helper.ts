import _ from 'lodash';

/**
 * 生成uuid
 * @param prefix uuid前缀
 * @return string
 */
export const uuid = (prefix?: string) => {
  function s4() {
    return Math.floor((1 + Math.random()) * 0x10000)
      .toString(16)
      .substring(1);
  }

  const uuid = `${s4()}${s4()}-${s4()}-${s4()}-${s4()}-${s4()}${s4()}${s4()}`;

  return `${prefix ? prefix + '-' : ''}${uuid}`;
};

/**
 * 一次下载多个文件
 * @param files
 */
export const multipleDownload = (files:any) => {
  const a = document.createElement('a');

  document.body.appendChild(a);

  files.map((url:any, index:any) => {
    setTimeout(() => {
      a.setAttribute('href', url);

      a.click();
    }, index * 1000);

  });
  document.body.removeChild(a);
};

