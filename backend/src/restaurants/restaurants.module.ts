import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { RestaurantsResolver } from './restaurants.resolver';
import { RestaurantsService } from './restaurants.service';

@Module({
  imports: [AuthModule],
  providers: [RestaurantsResolver, RestaurantsService, GqlAuthGuard]
})
export class RestaurantsModule {}
