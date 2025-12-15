export default function Button({ children, onPress }) {
    return <button onClick={onPress} className="bg-teal-500 px-2 rounded-4xl text-white"
    >{children}</button>
}

