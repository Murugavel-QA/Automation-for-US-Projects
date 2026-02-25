export const loginData: any = {
    data1: {
        url: "http://192.168.0.151:8095/laps",
        username: "swathisub",
        password: "laps"
    },
    data2: {
        url: "http://192.168.0.151:8095/laps",
        username: "swathisub",
        password: "laps"
    }

}

export function getLoginData(dataset: any) {
    const data: any = loginData[dataset]
    return data
}
 