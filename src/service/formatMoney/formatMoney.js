export const FormatMoney = (amount) => {
    if (typeof amount !== 'number') {
        amount = Number(amount);
        if (isNaN(amount)) return '';
    } else if (amount == 0) {
        return '0 VND';
    }
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VND';
}


export const FormatMoney1 = (amount) => {
    if (typeof amount !== 'number') {
        amount = Number(amount);
        if (isNaN(amount)) return '';
    } else if (amount == 0) {
        return '';
    }
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VND';
}

