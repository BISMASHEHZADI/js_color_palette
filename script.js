const refreshbtn = document.querySelector('.refresh-btn')
const container = document.querySelector('.container')
const max_platte = 32;
const generate = ()=>{
    container.innerHTML = ''
    for (let i = 0; i < max_platte; i++) {
        
    let randomHex = Math.floor(Math.random()*0xfffff).toString(16);
    randomHex = `#${randomHex.padStart(6,'0')}`
    const color = document.createElement('li')
    color.classList.add('color')
    color.innerHTML = `
  <div class="rect-box" style="background:${randomHex}"></div>
  <span class="hex-value">${randomHex}</span>
`;
color.addEventListener('click',()=>copyColor(color,randomHex));

    container.appendChild(color)


    }    
        
    
}

    // console.log(randomHex);
generate();
const copyColor=(elem,hexval)=>{
    const colorElement = elem.querySelector('.hex-value')
    navigator.clipboard.writeText(hexval).then(()=>{
        colorElement.innerText = 'Copied'
        setTimeout(()=>colorElement.innerText=hexval,1000)
    }).catch(()=> alert('failed to copy the color code!'))
    
}

refreshbtn.addEventListener('click',generate);

