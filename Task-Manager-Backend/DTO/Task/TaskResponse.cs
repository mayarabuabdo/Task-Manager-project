namespace Task_Manager.DTO.Task
{
  public class TaskResponse
  {
    public int Id { get; set; }
    public string title { get; set; }
    public string description { get; set; }
    public DateTime createdAt { get; set; }
    public  string status { get; set; }
    public int statusId { get; set; }
    public string priority { get; set; }
    public int priorityId { get; set; }
    public int totalRecords { get; set; }
  }
}
