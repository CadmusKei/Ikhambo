
export default function Title({custom, children}) {
    return (
        <h className={`text-7xl z-50 font-extrabold text-shadow-lg text-shadow-neutral-800 ${custom}`}>{children}</h>
    );
}