import "./right-container.css";

export function RightContainer() {
    return (
        <div className="right-container">
            <div className="btn-login">
                <p className="crear-una-cuenta">Crear una cuenta</p>
            </div>
            <p className="la-plataforma-que-facilita-tus">La plataforma que facilita tus actividades universitarias xd</p>
            <div className="logo-olita"></div>
            <div className="logo-text"></div>
        </div>
    );
}

/* right-container.css */
:root {
    --naranja: #F1856B;
    --azul-fuerte: #227585;
}
.right-container {
    position: relative;
    width: 43.625rem;
    height: 64.125rem;
    border-radius: 31.25rem 0rem 0rem 31.25rem;
    background: #F8F8F8;
}
.btn-login {
    position: absolute;
    left: 13.78125rem;
    top: 48.5rem;
    display: flex;
    flex-direction: row;
    gap: 0.625rem;
    padding: 0.75rem 1.125rem 0.75rem 1.125rem;
    justify-content: flex-start;
    align-items: baseline;
    border-radius: 1.875rem;
    background: var(--naranja, #F1856B);
}
.crear-una-cuenta {
    color: #F8F8F8;
    font-family: "Liberation Sans";
    font-size: 2.25rem;
    font-weight: 700;
}
.la-plataforma-que-facilita-tus {
    position: absolute;
    left: 5.0625rem;
    top: 39.72375rem;
    width: 38.125rem;
    height: 5.421875rem;
    color: var(--azul-fuerte, #227585);
    font-family: "Liberation Sans";
    font-size: 2.25rem;
    font-weight: 400;
    text-align: center;
}
.logo-olita {
    position: absolute;
    left: 9.796875rem;
    top: 12.09875rem;
    width: 28.65625rem;
    height: 19.96375rem;
    background: url(image.png) center / cover;
}
.logo-text {
    position: absolute;
    left: 16.59375rem;
    top: 32.0625rem;
    width: 15.0625rem;
    height: 5.3125rem;
    background: url(image.png) center / cover;
}
