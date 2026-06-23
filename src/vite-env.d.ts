/// <reference types="vite/client" />
declare module "*.vue" {
  import { defineComponent } from "vue";
  const Component: ReturnType<typeof defineComponent>;
  export default Component;
}
declare const wx: any
declare module 'image-conversion'
declare module '@ans1998/vue3-color'
declare module "crypto-js"
declare module "js-cookie"
declare module "websocket"
declare module "moment"
declare const window:any
declare const device:any