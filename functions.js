* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-size: 14px;
    font-family: Arial, Helvetica, sans-serif;
    scroll-behavior: smooth;
}

:root {
    --primary-color: #4385ff;
    --secondary-color: #1a1a1a;
    --text-color: #fff;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-9px);
    }
}

//Header Styles
header {
    background-color: #111111;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;

    img {
        width: 170px;
        margin: 0 30px;
    }

    svg {
        width: 30px;
        height: 30px;
        fill: var(--text-color);
        margin-right: 20px;
        display: none;
    }

    nav {
        display: flex;

        svg {
            width: 22px;
            height: 22px;
        }

        a {
            color: var(--text-color);
            text-decoration: none;
            font-size: 15px;
            transition: color 0.3s;
            padding: 40px 31px;
            font-weight: 600;
            transition: all 0.15s ease-out;
            display: flex;
            gap: 10px;
            align-items: center;

            &:hover {
                color: var(--primary-color);
                background-color: var(--text-color);
                transition: all 0.1s ease-in;

                svg {
                    fill: var(--primary-color);
                }
            }
        }
    }
}

#nav-logo {
    display: none;
}

//Banner Styles
.banner {
    background-image: url('/assets/faros.webp');
    background-size: cover;
    background-position: center;
    height: 900px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 97px;
}
.banner-container {
    position:relative;
    gap: 20px;
    padding: 20px;
    bottom: -250px;
    background-color: rgba(26, 26, 26, 0.8);
    width: 100%;
    height: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    text-transform: uppercase;
    letter-spacing: -2px;

    .banner-line {
        width: 200px;
        height: 4px;
        background-color: var(--primary-color);
        margin: 20px 0;
    }

    h2 {
        color: var(--text-color);
        font-size: 2.5rem;
    }
    
    p {
        font-size: 3.8rem;
        color: var(--text-color);
    }
}

//Contact us styles
.contact-us {
    position: fixed;
    top: 815px;
    right: 60px;
    background-color: #25d366;
    fill: var(--text-color);
    text-align: center;
    border-radius: 50px;
    padding: 15px 17px;
    animation: float 3s ease-in-out infinite;

    &:hover {
        background-color: #dbdbdb;
        fill: #25d366;
        transform: scale(1.07);
        transition: all 0.1s ease-in;
        cursor: pointer;
    }

    &:active {
        transform: scale(0.95);
        transition: all 0.1s ease-out;
    }

    svg {
        width: 30px;
        height: 30px;
    }
}

//What we do styles
.whatDo {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: var(--secondary-color);
    color: var(--text-color);

    h2 {
        font-size: 3rem;
        margin-bottom: 50px;
        text-transform: uppercase;
        color: var(--primary-color);
    }

    p {
        font-size: 1.2rem;
        margin: 20px;
    }

    .whatDo-image {
        background-image: url('/assets/before-faro.png');
        background-size: cover;
        background-position: center;
        width: 100%;
        transition: background-image 0.3s ease-in-out;
        object-fit: cover;

        &:hover {
            background-image: url('/assets/after-faro.png');
            transition: background-image 0.3s ease-in-out;
        }
    }
}

.whatDo-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
}

.whatDo-right {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    padding: 20px;
    height: 500px;

    img {
        width: 100%;
        max-width: 400px;
        border-radius: 25px;
        margin-top: 20px;
    }

    button {
        margin-top: 20px;
        padding: 20px 30px;
        background-color: var(--primary-color);
        color: var(--text-color);
        text-decoration: none;
        font-weight: 600;
        border-radius: 5px;
        transition: all 0.3s ease;
        border: none;

        &:hover {
            background-color: var(--text-color);
            color: var(--primary-color);
            transition: all 0.3s ease;
            cursor: pointer;
            transform: scale(1.03);
        }

        &:active {
            transform: scale(0.95);
            transition: all 0.1s ease-out;
        }
    }
}

.whyUs {
    background-color: var(--text-color);
    color: var(--secondary-color);
    padding: 80px 20px;
    text-align: center;

    h1 {
        font-size: 3.5rem;
        margin-bottom: 50px;
        text-transform: uppercase;
    }

    p {
        font-size: 1.2rem;
        max-width: 600px;
        margin: 0 auto;
    }
}

.whyUs-container {
    display: flex;
    flex-direction: row;
    gap: 40px;
    justify-content: center;

    svg {
        width: 50px;
        height: 50px;
        fill: var(--primary-color);
        margin-bottom: 20px;
    }
}

.whyUs-child {
    max-width: 250px;
    transform: translateY(50px);
    opacity: 0;
    transition: all 0.6s ease;
}

.whyUs-child.animate {
    transform: translateY(0);
    opacity: 1;
}

//Restore Styles
.restore {
    background-color: var(--secondary-color);
    color: var(--text-color);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;

    h1 {
        font-size: 4.5rem;
        color: var(--primary-color);
        margin-bottom: 25px;
    }

    h2 {
        font-size: 2rem;
        margin-bottom: 25px;
    }
}

.restore-line {
    width: 200px;
    height: 4px;
    background-color: var(--primary-color);
    margin: 25px 0;
}

.restore-container {
    display: flex;
    padding: 15px;
    gap: 20px;

    img {
        width: 250px;
        height: 180px;
        margin: 15px;
        border-radius: 15px;
        opacity: 0;
        transform: translateY(50px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    img.animate {
        transform: translateY(0);
        opacity: 1;
    }
}

.restore-left-img {
    display: flex;
    align-items: center;
    flex-direction: column;
}

.restore-right-img {
    display: flex;
    align-items: center;
    flex-direction: column;
}

.restore-left {
    display: flex;
    align-items: center;

    p {
        writing-mode: vertical-rl;
        text-orientation: upright;
        font-size: 1.5rem;
        text-transform: uppercase;
        font-weight: 600;
        margin: 50px;
        color: var(--primary-color);
    }
}

.restore-right {
    @extend .restore-left;
}

//Footer styles
footer {
    background-color: #111111;
    color: var(--text-color);
    text-align: center;
    padding: 20px;

    h1 {
       color: var(--primary-color);
       font-size: 4rem;
       margin-bottom: 25px; 
    }

    h2 {
        font-size: 2rem;
        margin-bottom: 25px;
    }

    p {
        font-size: 1.3rem;
        padding-bottom: 15px;
    }

    a {
        color: var(--primary-color);
        text-decoration: none;
        @extend p;
    
        &:hover {
            text-decoration: underline;
        }
    }
}

//Responsive Styles
@media screen and (max-width: 768px) {

    .whatDo-container {
        display: flex;
        flex-direction: column;
    }

    .whatDo-image {
        width: 100%;
        height: 300px;
    }

    header {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;
        padding: 15px 20px;

        svg {
            display: block;
            cursor: pointer;
            margin-right: 16px;
        }

        img {
            margin: 0;
        }
    }

    .nav-menu {
        display: flex;
        position: absolute;
        top: 87px;
        right: 0;
        width: 280px;
        height: 90vh;
        flex-direction: column;
        align-items: center;
        background-color: var(--secondary-color);
        padding-top: 70px;
        overflow: hidden;
        transform: translateX(100%);
        opacity: 0;
        visibility: hidden;
        transition: transform 0.3s ease, opacity 0.3s ease, visibility 0.3s ease;
        justify-content: space-between;
    }

    nav {
        display: flex;
        flex-direction: column;
    }


    #nav-logo {
        display: block;
        width: 90px;
        margin-bottom: 20px;
    }

    .nav-menu.active {
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
    }

    .nav-menu a {
        width: 100%;
        padding: 16px 20px;
        text-align: center;
    }

    .whatDo-container {
        display: flex;
        flex-direction: column-reverse;
    }

    .contact-us {
        top: auto;
        bottom: 70px;
        right: 20px;
        z-index: 1000;    
    }

    .banner {
        margin-top: 88px;
        height: 500px;
    }

    .banner-container {
        padding: 20px;
        bottom: -126px;
        height: 250px;

        h2 {
            font-size: 1.8rem;
        }

        p {
            font-size: 2rem;
        }
    }
    
    .whyUs {

        h1 {
            font-size: 2.5rem;
        }

        p {
            font-size: 1rem;
        }
    }

    .whyUs-container {
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .whyUs-child {
        max-width: 150px;
    }

    .restore {
        
        h1 {
           font-size: 2.5rem; 
        }

        h2 {
            font-size: 1.5rem;
        }
    }

    .restore-left-img, .restore-right-img {

        img {
            width: 150px;
            height: 100px;
        }
    }

    .restore-left {

        p {
            display: none;
        }
    }
}