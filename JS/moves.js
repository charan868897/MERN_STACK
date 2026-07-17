const box=document.getElementById("box")
{
    x+=20;
    box.style.left=x+"px";
}
function moveleft()
{
    x+=20;
    box.style.right=x+"px";

}
function moveright()
{
    x+=20;
    box.style.left=x+"px";

}
function moveUp()
{
    x+=20;
    box.style.top=x+"px";

}
function moveDown()
{
    x+=20;
    box.style.Up=x+"px";

}
document.addEventListener(
    "keydown",
    (event)=>
    {
        if(event.key=="ArrowUp")
        {
           y-=30;
        }
        if(event.key=="ArrowDownp")
        {
           y+=30;
        }
         if(event.key=="ArrowUp")
        {
           x-=300;
        }
         if(event.key=="ArrowUp")
        {
           x+=30;
        }
       box.style.left=x+"px"
    }
)