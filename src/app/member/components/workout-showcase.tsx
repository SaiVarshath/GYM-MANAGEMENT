
import Image from "next/image"
import Link from "next/link"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { workouts } from "@/lib/mock-data"

export function WorkoutShowcase() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Explore Workouts</CardTitle>
      </CardHeader>
      <CardContent>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {workouts.map((workout) => (
              <CarouselItem key={workout.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Link href={`/member/workout/${workout.id}`}>
                    <Card className="overflow-hidden group">
                      <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                         <Image
                            src={workout.imageUrl}
                            alt={workout.name}
                            width={600}
                            height={400}
                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={workout.aiHint}
                          />
                        <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                          <h3 className="text-xl font-semibold text-white">{workout.name}</h3>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </CardContent>
    </Card>
  )
}
