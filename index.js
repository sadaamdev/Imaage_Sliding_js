let image_slider=document.querySelector('#slider')
let next_btn=document.querySelector('#next')
let prev_btn=document.querySelector('#prev')

let images=[
    "https://media.cntraveler.com/photos/5fc6818f3cfe1de2cab79372/master/pass/Amsterdam-GettyImages-840603854.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvPJXVegRDWlT6fqlxd06Ue5IWupXcD8wE8s4hPajDmLGBJbZcWFe4akc4lUWCz-LGQbg&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSFZPvNLI7dX4YfZfTQZ-oV2CDb57E7LGFhQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThds3KIwvj9nYtt7lBUTq7b95wQQt4zmJs_UHjSMjO1k2umedLAh7aAeGnAMjcElQs8bc&usqp=CAU"
]

let index_img=0;

const image_show=()=>{
    image_slider.src=images[index_img]
}
image_show()

next_btn.addEventListener('click',()=>{
    if(index_img<images.length -1){
        index_img++;
        image_show()
    }
})

prev_btn.addEventListener('click',()=>{
    if(index_img>0){
        index_img--;
        image_show()
    }
})