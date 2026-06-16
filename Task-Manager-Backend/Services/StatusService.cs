using Task_Manager.Models;
using Task_Manager.DTO;
using Task_Manager.DTO.Task;
using Microsoft.EntityFrameworkCore;
namespace Task_Manager.Services
{
  public class StatusService(AppDBContext context) : IStatusService
  {


    public async Task<APIResponse> getStatus()
    {
      try
      {
        var Status = context.Status.ToList();
        return new APIResponse
        {
          Success = true,
          StatusCode = 200,
          Data = Status
        };
      }
      catch (Exception ex)
      {
        return new APIResponse
        {
          Success = false,
          StatusCode = 500,
          Error = "error happen while get data "
        };
      }

    }

  }
}
