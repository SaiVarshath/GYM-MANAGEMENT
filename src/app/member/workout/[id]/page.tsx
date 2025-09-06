
'use client'

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { workouts, type Workout, type Customer } from '@/lib/mock-data';
import { AppHeader } from '@/components/shared/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { IndianRupee, CheckCircle, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';

export default function WorkoutDetailPage() {
  const params = useParams();
  const { id } = params;
  const { user, updateCustomerPlan } = useAuth();
  const { toast } = useToast();

  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    notFound();
  }

  const handleSelectPlan = () => {
    if (user?.customerData) {
      updateCustomerPlan(user.customerData.id, workout.name, workout.price);
      toast({
        title: 'Plan Updated!',
        description: `Your membership has been changed to ${workout.name}.`,
      });
    }
  };

  const isCurrentPlan = user?.customerData?.plan === workout.name;

  const workoutImageUrls: Record<string, string[]> = {
    w1: [
      "/images/weight-training-1.jpg",
      "/images/weight-training-2.jpg",
      "/images/weight-training-3.jpg",
      "/images/weight-training-4.jpg",
      "/images/weight-training-5.jpg",
      "/images/weight-training-6.jpg",
    ],
    w2: [
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
    ],
    w3: [
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
    ],
    w4: [
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
    ],
    w5: [
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
      "https://share.google.com/images/Tiyf0us3y5lWogasw",
    ],
  }

  const images = workoutImageUrls[workout.id] || [...Array(6)].map((_, i) => `https://picsum.photos/400/300?random=${i}&hint=${workout.aiHint}`);


  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1 p-4 md:p-8 lg:p-10">
        <div className="container mx-auto">
          <div className="mb-6">
            <Link href="/member" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-4xl font-bold">{workout.name}</CardTitle>
                  <CardDescription>{workout.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {images.map((src, i) => (
                      <div key={i} className="aspect-video relative overflow-hidden rounded-lg">
                        <Image
                          src={src}
                          alt={`${workout.name} image ${i + 1}`}
                          fill
                          className="object-cover"
                           data-ai-hint={workout.aiHint}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Membership Plan</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center text-center">
                  <div className="flex items-baseline mb-4">
                    <IndianRupee className="h-8 w-8" />
                    <span className="text-5xl font-bold">{workout.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Get full access to all {workout.name} classes and equipment.
                  </p>
                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={handleSelectPlan}
                    disabled={isCurrentPlan}
                  >
                    {isCurrentPlan ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Current Plan
                      </>
                    ) : 'Select This Plan'}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
