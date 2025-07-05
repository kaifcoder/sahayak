import { GraduationCap, Languages, Lightbulb, Paintbrush } from "lucide-react";
import { Header } from "@/components/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LocalContentGenerator from "@/components/local-content-generator";
import DifferentiatedMaterialsCreator from "@/components/differentiated-materials-creator";
import KnowledgeBase from "@/components/knowledge-base";
import VisualAidDesigner from "@/components/visual-aid-designer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full container mx-auto p-4 md:p-8">
        <Tabs defaultValue="local-content" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
            <TabsTrigger value="local-content" className="py-2">
              <Languages className="mr-2" />
              Local Content
            </TabsTrigger>
            <TabsTrigger value="differentiated-materials" className="py-2">
              <GraduationCap className="mr-2" />
              Differentiated Materials
            </TabsTrigger>
            <TabsTrigger value="knowledge-base" className="py-2">
              <Lightbulb className="mr-2" />
              Knowledge Base
            </TabsTrigger>
            <TabsTrigger value="visual-aid" className="py-2">
              <Paintbrush className="mr-2" />
              Visual Aid
            </TabsTrigger>
          </TabsList>
          <TabsContent value="local-content" className="mt-6">
            <LocalContentGenerator />
          </TabsContent>
          <TabsContent value="differentiated-materials" className="mt-6">
            <DifferentiatedMaterialsCreator />
          </TabsContent>
          <TabsContent value="knowledge-base" className="mt-6">
            <KnowledgeBase />
          </TabsContent>
          <TabsContent value="visual-aid" className="mt-6">
            <VisualAidDesigner />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
