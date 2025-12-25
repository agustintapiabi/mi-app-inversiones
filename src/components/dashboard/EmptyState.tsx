import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function EmptyState() {
    return (
        <Card className="col-span-full py-12">
            <CardContent className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="rounded-full bg-muted p-4">
                    <PlusCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold">No assets found</h3>
                <p className="text-sm text-gray-500">
                    Start building your portfolio by adding your first asset.
                </p>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Asset
                </Button>
            </CardContent>
        </Card>
    );
}
