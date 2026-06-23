
export interface Menu {
    id?: number;

    type?: string //0 节点菜单， 1 路由菜单

    level?: number //0 超级管理，1 普通管理，2 商户，3 客服

    sort?: number

    path?: string;

    name?: string;

    component?: string;

    children?: Menu[];

    create_time?: string

    parent?: number | null

    meta: MenuMeta
}

export interface MenuMeta {
    title?: string
    icon?: string
    isHide?: boolean // 是否隐藏
    isKeepAlive?: boolean // 是否缓存
    isAffix?: boolean // 是否固定
}
export interface Auth {
    id?: number
    name?: string
    level?: number
    authMenu?: Array<Menu>
}

export interface Level {
    id?: number
    levelName?: string
    level?: number
}




export interface Manage {
    id?: number
    userName?: string
    password?: string
    nickName?: string
    department?: string
    phone?: string
    sex?: string
    avatar?: string
    roleId?: number //角色id
    level?: number
    openid?: number
}


export interface Hospital {
    id?: number
    introduction?: string
    create_time?: string
}

export interface Imgandtext {
    id?: number
    title?: string
    text?: string
    create_time?: string
}





export interface Question {
    id?: number
    serial?: number //序号
    type?: number //选择或问答
    Multiple?: number //是否多选
    problem?: string
    disuse?: boolean
    option?: Options[]
}

export interface Options {
    id?: number
    option: string
}

export interface Answer {
    patient_name?: string,
    patient_id?: string,
    replied?: string | null,
    problem?: string,
    options?: string[]
}

export interface Message {
    id?: number
    route?: string
    text?: string
    status?: boolean
}

export interface Version {
    versions?: string
    filename?: string
    description?: string
}


export interface Campus {
    id?: number
    hosp_id?: string
    hosp_name?: string
    hosp_address?: string
    hosp_tel?: string
    img?: string
    status?: boolean
}

export interface DeptClass {
    id?: number
    className?: string
    sort?: number
    status?: boolean
    campusId?: number
    parent?: number
}

export interface Dept {
    id?: number
    deptName?: string
    deptCode?: string
    deptAddress?: string
    introduction?: string
    classId?: number
    campusId?: number
    icon?: string
    status?: boolean
    sort?: number
}

export interface Doctor {
    id?: number
    doctorName?: string
    doctorCode?: string
    deptName?: string
    deptCode?: string
    title?: string
    photoUrl?: string
    goodAt?: string
    description?: string
    sort?: number
    create_time?: Date
}

export interface Order {
    id?: number
    patientName?: string
    patientId?: string
    deptCode?: string
    deptName?: string
    deptAddress?: string
    doctorCode?: string
    doctorName?: string
    visitId?: string
    ghDate?: string
    ghTime?: string
    Fee?: string
    hisYjsRequest?: string
    hisYjsResponse?: string
    hisJsRequest?: string
    hisJsResponse?: string
    hisThRequest?: string
    hisThResponse?: string
    hisYBYjsRequest?: string
    hisYBYjsResponse?: string
    hisYBJsRequest?: string
    hisYBJsResponse?: string
    outTradeNo?: string
    timeout?: number
    countDown?: number
    status?: number
    userId?: number
    cardId?: number
    create_time?: string
    pay_time?: string
    type?: string
    YBFee?: string
    SFFee?: string
}

export interface RefundOrder {
    id?: number
    operator?: string
    patientId?: string
    patientName?: string
    outTradeNo?: string
    outRefundNo?: string
    reason?: string
    refundAmount?: string
    totalAmount?: string
    status?: number //0成功 1失败 2已申请
    create_time?: string
}

export interface Version {
    id?: number
    versions?: string
    description?: string
    filename?: string
    create_time?: string
    status?: number //0正常，1删除
}

export interface Terminal {
    id?: number
    terminal_no?: string
    version?: string
    address?: string
    IP?: string
    MAC?: string
    NO?: string
    status?: number
    msg?: string
    config?: Terminal_config[]
    devices?: Device[]
}

export interface Config {
    id?: number
    code?: string
    name?: string
    value?: string
    sort?: number
    status?: number
}

export interface Terminal_config {
    id?: string
    terminalId?: number
    code?: string
    name?: string
    value?: string
    sort?: number
}

export interface Terminal_close {
    id?: number
    type?: string //0每天 1周
    day?: string
    sun?: string
    mon?: string
    tue?: string
    web?: string
    thu?: string
    fri?: string
    sta?: string
    terminalId?: number;
}

export interface Page_menu {
    id?: number
    terminalId?: number
    type?: string
    typeName?: string
    level?: number //级别，1，2，3
    bgImg?: string
    bgColor?: string
    text?: string
    enText?: string
    path?: string
    sort?: number
    disabled?: boolean
    disabledTime?: string
    icon?: string
    steps?: string[]
    business?: string
    isLogin?: boolean
    device?: string
    isSignup?: boolean
    parent?: number | null
    children?: Page_menu[];

}

export interface Banner {
    id?: number
    terminalId?: number
    type?: string //1图片，2视频
    url?: string //文件路径
    time?: number  //轮播时长，视频时长，单位秒
    sort?: number
    disabled?: boolean
    create_time?: Date
}

export interface Device {
    id?: number
    name?: string
    value?: string
    portcom?: string
    baud?: string
    identify?: string
    model?: string
}

export interface Logs {
    id?: number
    terminalId?: number
    logs?: string
    create_time?: string
}