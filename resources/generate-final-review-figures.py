"""Draw the twelve explanatory figures; no instructor slide images are copied."""
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

OUT=Path(__file__).resolve().parent.parent/'notes/mathematical-notes/calculus/final-review/figures'
OUT.mkdir(parents=True,exist_ok=True)
BLUE='#2864a2'; GREEN='#27765d'; ORANGE='#c58134'; PURPLE='#7b62a6'; GRAY='#717983'
plt.rcParams.update({'font.family':'DejaVu Serif','font.size':9,'axes.spines.top':False,'axes.spines.right':False,'axes.labelsize':9,'axes.titlesize':10,'legend.fontsize':8,'figure.facecolor':'white','savefig.facecolor':'white','axes.grid':True,'grid.alpha':.15})
def canvas():
    fig,axs=plt.subplots(1,2,figsize=(7.2,2.15),layout='constrained')
    for ax in axs: ax.tick_params(labelsize=8); ax.set_xlabel('$x$')
    return fig,axs
def save(fig,n):
    fig.savefig(OUT/f'week{n:02}.png',dpi=190,metadata={'Software':'MAT1011 mathematical figures'})
    plt.close(fig)

fig,(a,b)=canvas(); x=np.r_[np.linspace(-.5,-.002,1600),np.linspace(.002,.5,1600)];a.plot(x,x*x*np.sin(1/x),c=BLUE,lw=1);a.plot(x,x*x,'--',c=GRAY,lw=.8);a.plot(x,-x*x,'--',c=GRAY,lw=.8);a.set_title(r'$x^2\sin(1/x)$: the envelope tends to $0$');a.set_ylim(-.27,.27)
b.plot([-.8,0],[-1,-1],c=PURPLE);b.plot([0,.8],[1,1],c=PURPLE);b.scatter([0,0],[-1,1],facecolors='white',edgecolors=PURPLE,zorder=5);b.scatter([0],[0],c=PURPLE,s=20);b.axvline(0,c=GRAY,lw=.6);b.set_title('One-sided limits can disagree');b.set_ylim(-1.4,1.4);save(fig,1)

fig,(a,b)=canvas(); n=np.arange(1,25);a.plot(n,(-1.)**n/n,'o-',c=BLUE,ms=3,lw=.8);a.axhline(0,c=GRAY,lw=.8);a.axhline(.5,c=GREEN,ls='--',lw=.8);a.axhline(-1,c=ORANGE,ls='--',lw=.8);a.set_xlabel('$n$');a.set_title(r'$(-1)^n/n\to0$: bounded, not monotone')
for x in [np.linspace(-5,1.7,500),np.linspace(2.3,7,500)]:b.plot(x,(x*x-3)/(2*x-4),c=BLUE)
x=np.linspace(-5,7,200);b.plot(x,x/2+1,'--',c=GREEN,lw=1);b.axvline(2,c=ORANGE,ls=':',lw=1);b.set_ylim(-5,8);b.set_title(r'Oblique asymptote $y=x/2+1$');save(fig,2)

fig,(a,b)=canvas(); xx=np.linspace(-2.1,2.1,400);X,Y=np.meshgrid(xx,xx);a.contour(X,Y,X*X+X*Y+Y*Y,levels=[3],colors=[BLUE]);a.plot(xx,2-xx,c=ORANGE,lw=1);a.scatter([1],[1],s=18,c=ORANGE);a.set_aspect('equal');a.set_ylim(-2.1,2.1);a.set_title(r'$x^2+xy+y^2=3$: tangent at $(1,1)$')
x=np.linspace(-.7,.7,300);b.plot(x,np.sqrt(1+x),c=BLUE,label=r'$\sqrt{1+x}$');b.plot(x,1+x/2,'--',c=ORANGE,label=r'$1+x/2$');b.legend(frameon=False);b.set_title('Linear part and quadratic error');save(fig,3)

fig,(a,b)=canvas();x=np.linspace(1,2.2,300);a.plot(x,x*x-2,c=BLUE);a.axhline(0,c=GRAY,lw=.7)
for q,col in [(2,ORANGE),(1.5,GREEN)]:
    z=(q+2/q)/2;a.plot([z,q],[0,q*q-2],c=col,lw=1);a.plot([q,q],[0,q*q-2],':',c=col);a.scatter([z],[0],s=17,c=col)
a.set_title(r'Newton: $2\to1.5\to1.4167$');a.set_ylim(-1.1,2.5)
x=np.linspace(-4,4,500);b.plot(x,x/(1+x*x),c=BLUE);b.scatter([-1,1],[-.5,.5],c=ORANGE,s=18);b.scatter([-np.sqrt(3),0,np.sqrt(3)],[-np.sqrt(3)/4,0,np.sqrt(3)/4],c=GREEN,s=15);b.set_title('Extrema and inflection are different');save(fig,4)

fig,(a,b)=canvas()
for ax,upper,col in [(a,False,GREEN),(b,True,ORANGE)]:
    edges=np.linspace(0,1,7)
    for l,r in zip(edges[:-1],edges[1:]):ax.add_patch(Rectangle((l,0),r-l,(r if upper else l)**2,facecolor=col,alpha=.22,edgecolor=col,lw=.7))
    x=np.linspace(0,1,250);ax.plot(x,x*x,c=BLUE);ax.set_ylim(0,1.1);ax.set_xlim(0,1);ax.set_title(('Upper' if upper else 'Lower')+r' sum for $x^2$')
save(fig,5)

fig,(a,b)=canvas();x=np.linspace(0,2,300);a.fill_between(x,x*x,2*x,color=GREEN,alpha=.2);a.plot(x,x*x,c=BLUE);a.plot(x,2*x,c=BLUE);a.axvline(0,c=GRAY,lw=1);a.plot([1,1],[1,2],c=ORANGE,lw=4);a.plot([.75,np.sqrt(1.5)],[1.5,1.5],c=PURPLE,lw=3);a.set_title('Vertical shell / horizontal washer');a.set_ylim(0,4.3)
x=np.linspace(1,4,300);f=lambda x:x**3/12+1/x;b.plot(x,f(x),c=BLUE);z=np.linspace(1,4,6);b.plot(z,f(z),'o--',c=ORANGE,ms=3,lw=1);b.set_title('Arc length: polygonal approximation');save(fig,6)

fig,(a,b)=canvas();x=np.linspace(-1.5,1.4,300);a.plot(x,np.exp(x),c=BLUE,label=r'$e^x$');t=np.linspace(.1,4,300);a.plot(t,np.log(t),c=GREEN,label=r'$\ln x$');a.plot([-1.5,4],[-1.5,4],'--',c=GRAY,lw=.7);a.set_xlim(-1.5,4);a.set_ylim(-1.5,4);a.legend(frameon=False);a.set_title('Inverse graphs reflect in $y=x$')
x=np.linspace(-1.6,1.6,300);b.plot(x,np.sinh(x),c=BLUE,label=r'$\sinh x$');b.plot(x,np.cosh(x),c=ORANGE,label=r'$\cosh x$');b.legend(frameon=False);b.set_title(r'$\cosh^2x-\sinh^2x=1$');save(fig,7)

fig,(a,b)=canvas();x=np.linspace(-2.5,2.5,400);T=x-x**3/6+x**5/120;a.plot(x,np.sin(x),c=BLUE,label=r'$\sin x$');a.plot(x,T,'--',c=ORANGE,label=r'$T_5$');a.legend(frameon=False);a.set_title('A local polynomial approximation');b.plot(x,np.abs(np.sin(x)-T),c=BLUE,label='actual error');b.plot(x,np.abs(x)**7/5040,'--',c=ORANGE,label=r'$|x|^7/7!$');b.legend(frameon=False);b.set_title('The remainder needs its own bound');save(fig,8)

fig,(a,b)=canvas();t=np.linspace(0,np.pi/2,180);a.plot(np.sin(t),np.cos(t),c=BLUE);p=np.pi/3;u,v=np.sin(p),np.cos(p);a.plot([0,u,u,0],[0,0,v,0],c=ORANGE);a.text(.3,.07,r'$a\sin t$');a.text(u+.03,v/2,r'$a\cos t$');a.text(.32,.43,r'$a$');a.set_aspect('equal');a.set_xlim(-.1,1.25);a.set_ylim(-.1,1.1);a.set_title(r'$x=a\sin t$: choose a branch')
x=np.linspace(0,np.pi/2,300)
for n,col in [(1,BLUE),(2,GREEN),(4,ORANGE),(8,PURPLE)]:b.plot(x,np.sin(x)**n,c=col,label=f'$n={n}$')
b.legend(frameon=False,ncol=2);b.set_title(r'$I_n$: increasing powers, decreasing areas');save(fig,9)

fig,(a,b)=canvas();x=np.linspace(.02,1,500);a.plot(x,x**(-.5),c=GREEN,label=r'$p=1/2$');a.plot(x,x**(-1.3),c=ORANGE,label=r'$p=1.3$');a.set_yscale('log');a.legend(frameon=False);a.set_title(r'Near $0$: $\int_0^1 x^{-p}dx$ needs $p<1$')
for n in range(2,6):
    w=2.**(-n*n);b.plot([n-w,n,n+w],[0,n,0],c=PURPLE,lw=1.2)
b.axhline(0,c=GRAY,lw=.7);b.set_xlim(1.7,5.3);b.set_ylim(-.15,5.4);b.set_title('Tall narrow spikes can have finite area');save(fig,10)

fig,(a,b)=canvas();n=np.arange(1,21);s=np.cumsum((-1.)**(n-1)/n);a.plot(n[::2],s[::2],'o-',ms=3,c=ORANGE,label='odd sums');a.plot(n[1::2],s[1::2],'o-',ms=3,c=GREEN,label='even sums');a.axhline(np.log(2),c=GRAY,ls='--',lw=1);a.set_xlabel('$N$');a.set_title(r'Alternating bounds shrink to $\ln2$');a.legend(frameon=False)
x=np.linspace(1,7,350);b.plot(x,1/x**2,c=BLUE)
for k in range(2,7):b.add_patch(Rectangle((k,0),1,1/k**2,facecolor=GREEN,alpha=.22,edgecolor=GREEN,lw=.7))
b.set_title('Integral test: compare rectangles');b.set_xlim(1,7);b.set_ylim(0,1.05);save(fig,11)

fig,(a,b)=canvas();x,y=np.meshgrid(np.linspace(0,1,12),np.linspace(0,5,12));u=np.ones_like(x);v=1+y;norm=np.sqrt(u*u+v*v);a.quiver(x,y,u/norm,v/norm,angles='xy',scale_units='xy',scale=13,width=.003,color=GRAY,alpha=.5);t=np.linspace(0,1,300);a.plot(t,2*np.exp(t)-1,c=BLUE,label='exact');h=.2;xs=np.arange(0,1.001,h);ys=2*(1+h)**np.arange(len(xs))-1;a.plot(xs,ys,'o--',c=ORANGE,ms=3,label='Euler');a.set_ylim(0,5);a.legend(frameon=False);a.set_title(r'$y\prime=1+y$: slope field and Euler')
x=np.linspace(.25,3,300);X,Y=np.meshgrid(x,x);b.contour(X,Y,X*Y,levels=[.6,1.4,2.5,4],colors=[BLUE],linewidths=.9);b.contour(X,Y,Y*Y-X*X,levels=[-4,-1.5,0,1.5,4],colors=[ORANGE],linewidths=.9);b.set_aspect('equal');b.set_title(r'$xy=a$ and $y^2-x^2=C$ are orthogonal');save(fig,12)
print('Wrote 12 original mathematical figures to',OUT)
