
export default function Title({custom, children}) {
    return (
        <h className={`text-7xl font-extrabold ${custom}`}>{children}</h>
    );
}