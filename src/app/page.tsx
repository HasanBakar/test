import alerts from "./Alert.module.css"
import BtnStyles from "./Button.module.css"

export default function Home() {
  return (
    <>
    <h1 className="text-7xl">Hello test Tailwind work or not?</h1>
    <div className="min-h-screen flex flex-col justify-center items-center gap-4">
            <div className={alerts.success}>
                This is a success alert !
            </div>
            <div className={alerts.danger}>
                This is a danger alert !
            </div>
             <button className={`${BtnStyles.primary} text-3xl`}>Primary</button>
            <button className={BtnStyles.error}>Error</button>
        </div>
    </>
  );
}
