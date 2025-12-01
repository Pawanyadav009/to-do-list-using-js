let input = document.querySelector('#input')
        let box = document.querySelector('.box')
        let theme = document.getElementById('theme')
        let body = document.querySelector('#body')
        let t = 1;
        theme.addEventListener('click',()=>{
            if(t==1){
                body.style.backgroundColor = 'black'
                theme.textContent = 'dark'
                t=2;
            }
            else{
                body.style.backgroundColor = 'white'
                theme.textContent = 'light'
                t=1;
            }
            })

        function addel(){

            let w = document.createElement('div')
            w.style.margin = "10px"

            let para = document.createElement('p')
            para.textContent = input.value;

            para.classList.add('para1')

            let delbtn = document.createElement('button')
            delbtn.textContent = 'delete'

            
            let donebtn = document.createElement('button')
            donebtn.textContent = 'done'

            
            delbtn.classList.add('btn')
            donebtn.classList.add('btn')

            let hr = document.createElement('hr')

            w.appendChild(para)
            w.appendChild(delbtn)
            w.appendChild(donebtn)
            w.appendChild(hr)

            box.appendChild(w)
            
            delbtn.addEventListener('click', () => {
                w.remove() 

            
            })

            donebtn.addEventListener('click', () => {
                if (para.style.textDecoration === "line-through") {
                    para.style.textDecoration = "none"
                } else {
                    para.style.textDecoration = "line-through"
                }
            })

            
        }