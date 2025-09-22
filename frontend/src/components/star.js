const generateStar = (count, maxwidth, maxheight) => {
    let star = []

    for (let i = 0; i <count; i++) {
        let x = Math.floor(Math.random() * maxwidth);
        let y = Math.floor(Math.random() * maxheight);
        star.push(`${x}px ${y}px 0 white`);
    }
    return star.join(', ');
}

let test = generateStar(100, 1920, 1080);
console.log(test);