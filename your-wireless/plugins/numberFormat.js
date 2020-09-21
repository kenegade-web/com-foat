import Vue from 'vue';
const numberFormat = {
    commatize(value) {
    	return value.toLocaleString();
    }
}

export default ({app}, inject) => {
    inject('numberFormat', numberFormat);
}