export function debounce(cb: (...args: any[]) => void, delay = 400) {
    let timeout:number;
    
    return (...args: any[]) => {
        clearTimeout(timeout);

        timeout  = setTimeout(() => cb(...args), delay);
    }
}