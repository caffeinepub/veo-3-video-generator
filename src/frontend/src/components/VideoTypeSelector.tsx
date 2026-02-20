import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Music, Mic2, Video, Tv, Users } from 'lucide-react';

interface VideoTypeSelectorProps {
  selectedType: string;
  onChange: (type: string) => void;
}

const videoTypes = [
  { 
    id: 'song', 
    label: 'Song', 
    description: 'Generate an original music composition',
    icon: Music 
  },
  { 
    id: 'lyrical video', 
    label: 'Lyrical Video', 
    description: 'Create a video with synchronized lyrics',
    icon: Mic2 
  },
  { 
    id: 'music video', 
    label: 'Music Video', 
    description: 'Produce a full music video experience',
    icon: Video 
  },
  { 
    id: 'talk shows', 
    label: 'Talk Show', 
    description: 'Generate engaging talk show content',
    icon: Tv 
  },
  { 
    id: 'reality TV shows', 
    label: 'Reality TV Show', 
    description: 'Create reality television content',
    icon: Users 
  },
];

export default function VideoTypeSelector({ selectedType, onChange }: VideoTypeSelectorProps) {
  return (
    <RadioGroup value={selectedType} onValueChange={onChange} className="space-y-3">
      {videoTypes.map((type) => {
        const Icon = type.icon;
        const isSelected = selectedType === type.id;
        
        return (
          <div key={type.id} className="relative">
            <RadioGroupItem
              value={type.id}
              id={type.id}
              className="peer sr-only"
            />
            <Label
              htmlFor={type.id}
              className={`
                flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all
                ${isSelected 
                  ? 'border-primary bg-primary/5 shadow-md' 
                  : 'border-border hover:border-primary/50 hover:bg-accent/50'
                }
              `}
            >
              <div className={`
                p-3 rounded-lg transition-colors
                ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
              `}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="font-semibold text-foreground">{type.label}</div>
                <div className="text-sm text-muted-foreground">{type.description}</div>
              </div>
            </Label>
          </div>
        );
      })}
    </RadioGroup>
  );
}
