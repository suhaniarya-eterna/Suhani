"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateProjectConceptAction } from "@/lib/actions";
import { ProjectConceptGeneratorOutput } from "@/ai/flows/project-concept-generator";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  userPrompt: z.string().min(10, { message: "Prompt must be at least 10 characters." }),
  existingProjectDescription: z.string().optional(),
});

export function ConceptLabSection() {
  const [result, setResult] = useState<ProjectConceptGeneratorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { userPrompt: "", existingProjectDescription: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await generateProjectConceptAction(values);
    setIsLoading(false);

    if (response.success) {
      setResult(response.data);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error,
      });
    }
  }

  return (
    <section id="lab">
      <div className="text-center mb-12">
        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Concept Lab</h2>
        <p className="text-muted-foreground mt-2 text-lg">My personal AI assistant to brainstorm and refine futuristic project concepts.</p>
      </div>
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <Card className="bg-card/50 backdrop-blur-lg border border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="w-6 h-6 text-primary" />
              <span className="font-headline">Generator</span>
            </CardTitle>
            <CardDescription>
              Provide a prompt or refine an existing idea.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="userPrompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Idea or Prompt</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., A decentralized platform for scientific research..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="existingProjectDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Existing Description (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Refine an existing concept by pasting it here." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Generate Concept
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="lg:mt-0">
          {isLoading && (
            <Card className="bg-card/50 backdrop-blur-lg border border-border/50">
              <CardHeader>
                <CardTitle className="font-headline">Generating...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="h-8 w-3/4 bg-muted/50 rounded animate-pulse" />
                 <div className="h-4 w-full bg-muted/50 rounded animate-pulse" />
                 <div className="h-4 w-5/6 bg-muted/50 rounded animate-pulse" />
                 <div className="h-20 w-full bg-muted/50 rounded animate-pulse mt-6" />
              </CardContent>
            </Card>
          )}

          {result && (
            <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/20 border">
              <CardHeader>
                <CardTitle className="font-headline text-3xl tracking-tight">{result.projectName}</CardTitle>
                <CardDescription className="text-base">{result.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-muted-foreground">{result.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Key Features</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {result.keyFeatures.map((feature, i) => <li key={i}>{feature}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Inspiration Keywords</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.inspirationKeywords.map((keyword, i) => <Badge key={i} variant="outline">{keyword}</Badge>)}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
