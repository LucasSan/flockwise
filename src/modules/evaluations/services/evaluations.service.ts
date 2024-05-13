import { Injectable } from '@nestjs/common';
import { EvaluationDto } from '../dto/evaluation.dto';
import {
  Evaluation,
  EvaluationTypeEnum,
  MessageTemplateEnum,
  Prisma,
} from '@prisma/client';
import { EvaluationsRepository } from '../repository/evaluations.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { EvaluationItemCompetencesService } from '@modules/evaluation-item-competences/services/evaluation-item-competences.service';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';
import { formatEvaluation } from './mapper';
import { User } from '@modules/users/entities/user.entity';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { UserLeaderRepository } from '@modules/user-leader/repository/user-leader.repository';
import { UserPairRepository } from '@modules/user-pair/repository/user-pair.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { UserNotificationRepository } from '@modules/user-notification/repository/user-notification.repository';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
    private readonly usersRepository: UsersRepository,
    private readonly competencesRepository: CompetencesRepository,
    private readonly rolesCompetencesRepository: RolesCompetenceRepository,
    private readonly mailerService: MailerService,
    private readonly userLeaderRepository: UserLeaderRepository,
    private readonly userPairRepository: UserPairRepository,
    private readonly evaluationTypesRepository: EvaluationTypesRepository,
    private readonly userNotificationRepository: UserNotificationRepository,
  ) {}
  async create(data: EvaluationDto, user?: User): Promise<Evaluation> {
    const evaluationType = await this.evaluationTypesRepository.findOne(
      {
        id: data.evaluationTypeId,
      },
      user,
    );

    if (evaluationType.name === EvaluationTypeEnum.PAIR) {
      const pairs = await this.userPairRepository.findAll({
        userId: data.userId,
        evaluationCycleId: null,
      });
      if (pairs.data.length > 0) {
        for (const item of pairs.data) {
          await this.userPairRepository.create({
            pairId: item.pairId,
            userId: item.userId,
            evaluationCycleId: data.evaluationCycleId,
          });
        }
      }
    }
    if (evaluationType.name === EvaluationTypeEnum.LEADER) {
      const leaders = await this.userLeaderRepository.findAll({
        userId: data.userId,
        evaluationCycleId: null,
      });
      await this.userLeaderRepository.create({
        leaderId: leaders.data[0].leaderId,
        userId: leaders.data[0].userId,
        evaluationCycleId: data.evaluationCycleId,
      });
    }

    const evaluation = await this.evaluationRepository.create(data);
    await this.userNotificationRepository.create({
      userId: data.evaluatorId,
      template: MessageTemplateEnum.NEW_EVALUATION,
      isRead: false,
    });

    const userData = await this.usersRepository.findOne({ id: data.userId });

    // Get all competences by user id.
    const competencesByRoleId = await this.rolesCompetencesRepository.findAll({
      roleId: userData.roleId,
    });

    // const competencesByUserIdData: PaginationResponse<CompetenceResponseDto> = {
    //   data: competencesByUserId.data,
    //   total: competencesByUserId.total,
    // };

    // const competencesByRoleId = await this.competencesRepository.findAll({
    //   roleId: user.roleId,
    // });

    const model = [];
    for (const competence of competencesByRoleId.data) {
      // Get all item competences by competence id.
      const itemCompetenceByCompetenceId =
        await this.itemCompetencesRepository.findAll({
          competenceId: competence.id,
        });

      for (const itemCompetence of itemCompetenceByCompetenceId.data) {
        model.push({
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.id,
        });
      }
    }

    await this.evaluationItemCompetencesService.createMany(model);
    await this.mailerService.sendMail({
      subject: 'New performance evaluation available!',
      recipients: [
        {
          address: user.email,
          name: user.name,
        },
      ],
      html: `<!DOCTYPE html>
      <html xmlns="http://www.w3.org/1999/xhtml">

      <head>
        <title></title>
        <!--[if !mso]><!-- -->
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <!--<![endif]-->
        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style type="text/css">
          #outlook a {
            padding: 0;
          }

          .ReadMsgBody {
            width: 100%;
          }

          .ExternalClass {
            width: 100%;
          }

          .ExternalClass * {
            line-height: 100%;
          }

          body {
            margin: 0;
            padding: 0;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
          }

          table,
          td {
            border-collapse: collapse;
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
          }

        </style>
        <!--[if !mso]><!-->
        <style type="text/css">
          @media only screen and (max-width:480px) {
            @-ms-viewport {
              width: 320px;
            }
            @viewport {
              width: 320px;
            }
          }
        </style>
        <!--<![endif]-->
        <!--[if mso]><xml>  <o:OfficeDocumentSettings>    <o:AllowPNG/>    <o:PixelsPerInch>96</o:PixelsPerInch>  </o:OfficeDocumentSettings></xml><![endif]-->
        <!--[if lte mso 11]><style type="text/css">  .outlook-group-fix {    width:100% !important;  }</style><![endif]-->
        <!--[if !mso]><!-->
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" type="text/css">
        <style type="text/css">
          @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap');
        </style>
        <!--<![endif]-->
        <style type="text/css">
          @media only screen and (max-width:595px) {
            .container {
              width: 100% !important;
            }
            .button {
              display: block !important;
              width: auto !important;
            }
          }
        </style>
      </head>

      <body style="font-family: 'Inter', sans-serif; background: #E5E5E5;">
        <table width="100%" cellspacing="0" cellpadding="0" border="0" align="center" bgcolor="#F6FAFB">
          <tbody>
            <tr>
              <td valign="top" align="center">
                <table class="container" width="600" cellspacing="0" cellpadding="0" border="0">
                  <tbody>
                    <tr>
                      <td style="padding:48px 0 30px 0; text-align: center; font-size: 14px; color: #4C83EE;">
                        Skills Evo
                      </td>
                    </tr>
                    <tr>
                      <td class="main-content" style="padding: 48px 30px 40px; color: #000000;" bgcolor="#ffffff">
                        <table width="100%" cellspacing="0" cellpadding="0" border="0">
                          <tbody>
                            <tr>
                              <td style="padding: 0 0 24px 0; font-size: 18px; line-height: 150%; font-weight: bold; color: #000000; letter-spacing: 0.01em;">
                                Hi ${user.name}!
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 0 0 10px 0; font-size: 14px; line-height: 150%; font-weight: 400; color: #000000; letter-spacing: 0.01em;">
                                You have a new performance evaluation available.
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 0 0 16px 0; font-size: 14px; line-height: 150%; font-weight: 400; color: #000000; letter-spacing: 0.01em;">
                                To access it, please log in to the platform by clicking the button below:
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 0 0 24px 0;">
                                <a class="button" href="https://skillsevo.com/login" title="Reset Password" style="width: 100%; background: #4C83EE; text-decoration: none; display: inline-block; padding: 10px 0; color: #fff; font-size: 14px; line-height: 21px; text-align: center; font-weight: bold; border-radius: 7px;">Access Skills Evo</a>
                              </td>
                            </tr>
                            <tr>
                            <tr>
                              <td style="padding: 0 0 16px;">
                                <span style="display: block; width: 117px; border-bottom: 1px solid #8B949F;"></span>
                              </td>
                            </tr>
                            <tr>
                              <td style="font-size: 14px; line-height: 170%; font-weight: 400; color: #000000; letter-spacing: 0.01em;">
                                Best regards, <br><strong>Skills Evo</strong>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 24px 0 48px; font-size: 0px;">
                        <!--[if mso | IE]>      <table role="presentation" border="0" cellpadding="0" cellspacing="0">        <tr>          <td style="vertical-align:top;width:300px;">      <![endif]-->
                        <!--[if mso | IE]>      </td></tr></table>      <![endif]-->
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
      </html>`,
    });
    return evaluation;
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationResponseDto>> {
    const result = await this.evaluationRepository.findAll(
      where,
      user,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    const dataFormated = result.data.map(formatEvaluation);
    return {
      data: dataFormated || [],
      total: result.total,
    };
  }

  async findFeedbackList(
    where: Prisma.UserScoreWhereInput,
    user: User,
    evaluatedId?: number,
    queryParams?: QueryParams,
  ) {
    if (!where.evaluationCycleId) {
      return {
        data: [],
        total: 0,
      };
    }
    const result = await this.evaluationRepository.findFeedbackList(
      where,
      user,
      evaluatedId,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findFeedbackByEvaluatedId(
    where: Prisma.UserScoreWhereInput,
    user: User,
  ) {
    const result = await this.evaluationRepository.findFeedbackByEvaluatedId(
      where,
      user,
    );
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findOne(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<EvaluationResponseDto> {
    const result = await this.evaluationRepository.findOne(where);
    return formatEvaluation(result);
  }

  async findItemCompetencesByEvaluationId(
    where: Prisma.EvaluationWhereUniqueInput,
    user: User,
  ) {
    return this.evaluationItemCompetencesService.findAll(
      {
        evaluationId: where.id,
      },
      user,
    );
  }

  async update(
    where: Prisma.EvaluationWhereUniqueInput,
    data: EvaluationDto,
  ): Promise<Evaluation> {
    return this.evaluationRepository.update(where, data);
  }

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    await this.evaluationRepository.delete(where);
    await this.evaluationItemCompetencesService.delete({
      evaluationId: where.id,
    });
  }
}
