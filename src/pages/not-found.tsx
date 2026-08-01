import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function NotFound() {
    const navigate = useNavigate()

    return (
        <div className="flex min-h-screen justify-center items-center bg-background px-4 w-full">
            <Card className="max-w-md w-full text-center shadow-lg h-fit">
                <CardContent className="pt-10 pb-8 flex flex-col items-center gap-4">

                    <AlertCircle className="h-12 w-12 text-destructive" />

                    <h1 className="text-4xl font-bold tracking-tight">404</h1>

                    <p className="text-muted-foreground text-sm">
                        Oops! The page you're looking for doesn’t exist or has been moved.
                    </p>

                    <div className="flex gap-3 mt-4">
                        <Button onClick={() => navigate("/")} className="text-black bg-amber-500 ho">
                            Go Home
                        </Button>
                        <Button variant="outline" onClick={() => navigate(-1)}>
                            Go Back
                        </Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    )
}