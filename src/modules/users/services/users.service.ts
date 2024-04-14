import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Prisma } from '@prisma/client';
import { UsersRepository } from '../repository/users.repository';
import { User } from '../entities/user.entity';
import { UserResponseDto } from '../dto/userResponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { MailerService } from '@modules/mailer/services/mailer.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly mailerService: MailerService,
  ) {}
  async create(data: CreateUserDto, user: User) {
    const result = await this.usersRepository.create(data, user);
    await this.mailerService.sendMail({
      subject: 'Welcome to Skills Evo!',
      recipients: [
        {
          address: data.email,
          name: data.name,
        },
      ],
      html: `
      <!DOCTYPE html>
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
                                Welcome, ${data.name}!
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 0 0 10px 0; font-size: 14px; line-height: 150%; font-weight: 400; color: #000000; letter-spacing: 0.01em;">
                                Thanks for choosing Skills Evo! We are happy to see you on board.
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 0 0 16px 0; font-size: 14px; line-height: 150%; font-weight: 400; color: #000000; letter-spacing: 0.01em;">
                                Your temporary password is: ${result.pwd}
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 0 0 16px 0; font-size: 14px; line-height: 150%; font-weight: 400; color: #000000; letter-spacing: 0.01em;">
                                To get started, access the platform by clicking the button below:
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
                        <div class="outlook-group-fix" style="padding: 0 0 20px 0; vertical-align: top; display: inline-block; text-align: center; width:100%;">
                          <span style="padding: 0; font-size: 11px; line-height: 15px; font-weight: normal; color: #8B949F;">[Company Legal Name]<br/>[Company Physical Address]</span>
                        </div>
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
      </html>
      `,
    });
    return result.result;
  }

  async findAll(queryParams?: QueryParams) {
    const result = await this.usersRepository.findAll(queryParams);
    const data = result.data.map((user) => this.formatUser(user));
    return {
      data,
      total: result.total,
    };
  }

  async findOne(
    where: Prisma.UserWhereUniqueInput,
    user?: User,
  ): Promise<UserResponseDto | null> {
    const result = await this.usersRepository.findOne(where, user);
    if (!result) return null;
    return this.formatUser(result);
  }

  async findOneByEmail(where: Prisma.UserWhereInput) {
    return this.usersRepository.findOneByEmail(where);
  }

  async getPermissionsByUserId(where: Prisma.UserWhereUniqueInput) {
    return this.usersRepository.getPermissionsByUserId(where);
  }

  async update(where: Prisma.UserWhereUniqueInput, data: UpdateUserDto) {
    return this.usersRepository.update(where, data);
  }

  async delete(where: Prisma.UserWhereUniqueInput): Promise<void> {
    await this.usersRepository.delete(where);
  }

  async updatePassword(data: ChangePasswordDto, user: User) {
    await this.usersRepository.updatePassword(data, user);
  }

  formatUser(user): UserResponseDto {
    return {
      id: user.id,
      profileHeader: {
        fullName: user.name,
        joiningDate: user.startCompanyAt,
        designation: user.roles.name,
        profileImg: user.image,
        designationIcon: 'mdi:invert-colors',
        coverImg: '/images/pages/profile-banner.png',
        perfilName: user.UserPerfil.name,
      },
      about: [
        {
          property: 'Name',
          value: user.name,
          icon: 'mdi:account-outline',
        },
        {
          property: 'Status',
          value: user.isActive ? 'active' : 'inactive',
          icon: 'mdi:check',
        },
        {
          property: 'Role',
          id: user.roles.id,
          value: user.roles.name,
          icon: 'mdi:star-outline',
        },
      ],
      contacts: [
        {
          property: 'Email',
          value: user.email,
          icon: 'mdi:email-outline',
        },
      ],
      teams: [
        ...user.userLeaders.map((userLeader) => {
          return {
            id: userLeader.leader.id,
            fullName: userLeader.leader.name,
            profileImg: userLeader.leader.image,
            type: 'Leader',
          };
        }),
        ...user.userPairs.map((userPair) => {
          return {
            id: userPair.pair.id,
            fullName: userPair.pair.name,
            profileImg: userPair.pair.image,
            type: 'Pair',
          };
        }),
      ],
    };
  }
}
