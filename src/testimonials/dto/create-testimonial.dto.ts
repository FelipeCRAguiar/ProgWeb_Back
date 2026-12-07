import { IsString, IsNotEmpty, MaxLength, IsOptional, IsDateString } from 'class-validator';

export class CreateTestimonialDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    authorName: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(1000)
    text: string;

    @IsString()
    @IsOptional()
    photoUrl?: string;

    @IsDateString()
    date: string;

}