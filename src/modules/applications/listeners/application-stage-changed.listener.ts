import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationStageChangedEvent } from '../events/application-stage-changed.event';

@Injectable()
export class ApplicationStageChangedListener {
  private readonly logger = new Logger(ApplicationStageChangedListener.name);

  @OnEvent('application.stage-changed', { async: true })
  handle(event: ApplicationStageChangedEvent): void {
    this.logger.log(
      `Application ${event.applicationId} moved to stage ${event.newStageId} ` +
        `(org: ${event.organizationId}, candidate: ${event.candidateId})`,
    );
    // Future: send notification, trigger webhook, etc.
  }
}
